package com.cl.service;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.IService;
import com.cl.utils.PageUtils;
import com.cl.entity.ForumReportEntity;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.ForumReportView;


/**
 * 论坛举报
 *
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
public interface ForumReportService extends IService<ForumReportEntity> {

    PageUtils queryPage(Map<String, Object> params);
    
   	List<ForumReportView> selectListView(QueryWrapper<ForumReportEntity> wrapper);
   	
   	ForumReportView selectView(@Param("ew") QueryWrapper<ForumReportEntity> wrapper);
   	
   	PageUtils queryPage(Map<String, Object> params,QueryWrapper<ForumReportEntity> wrapper);
   	

}

