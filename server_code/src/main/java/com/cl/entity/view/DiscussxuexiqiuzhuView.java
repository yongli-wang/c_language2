package com.cl.entity.view;

import com.cl.entity.DiscussxuexiqiuzhuEntity;

import com.baomidou.mybatisplus.annotation.TableName;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.BeansException;
import java.math.BigDecimal;

import java.io.Serializable;
import com.cl.utils.EncryptUtil;
 

/**
 * 学习求助评论表
 * 后端返回视图实体辅助类   
 * （通常后端关联的表或者自定义的字段需要返回使用）
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
@TableName("discussxuexiqiuzhu")
public class DiscussxuexiqiuzhuView  extends DiscussxuexiqiuzhuEntity implements Serializable {
	private static final long serialVersionUID = 1L;

	public DiscussxuexiqiuzhuView(){
	}
 
 	public DiscussxuexiqiuzhuView(DiscussxuexiqiuzhuEntity discussxuexiqiuzhuEntity){
 	try {
			BeanUtils.copyProperties(discussxuexiqiuzhuEntity,this);
		} catch (BeansException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
 		
	}



}
