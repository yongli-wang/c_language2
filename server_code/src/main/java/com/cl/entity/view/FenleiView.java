package com.cl.entity.view;

import com.cl.entity.FenleiEntity;

import com.baomidou.mybatisplus.annotation.TableName;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.BeansException;
import java.math.BigDecimal;

import java.io.Serializable;
import com.cl.utils.EncryptUtil;
 

/**
 * 分类
 * 后端返回视图实体辅助类   
 * （通常后端关联的表或者自定义的字段需要返回使用）
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
@TableName("fenlei")
public class FenleiView  extends FenleiEntity implements Serializable {
	private static final long serialVersionUID = 1L;

	public FenleiView(){
	}
 
 	public FenleiView(FenleiEntity fenleiEntity){
 	try {
			BeanUtils.copyProperties(fenleiEntity,this);
		} catch (BeansException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
 		
	}



}
